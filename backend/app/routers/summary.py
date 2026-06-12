from decimal import Decimal

from fastapi import APIRouter, Depends, Query
from sqlalchemy import extract, func, select
from sqlalchemy.orm import Session

from app.auth import get_current_user
from app.db.session import get_db
from app.models.category import Category
from app.models.transaction import Transaction, TransactionType
from app.models.user import User
from app.schemas.summary import CategorySpend, MonthlySummary

router = APIRouter(prefix="/summary", tags=["summary"])


@router.get("", response_model=MonthlySummary)
def monthly_summary(
    month: str = Query(pattern=r"^\d{4}-\d{2}$"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> MonthlySummary:
    year, month_number = [int(value) for value in month.split("-")]
    base_filters = (
        Transaction.user_id == current_user.id,
        extract("year", Transaction.date) == year,
        extract("month", Transaction.date) == month_number,
    )

    income = db.scalar(
        select(func.coalesce(func.sum(Transaction.amount), 0)).where(*base_filters, Transaction.type == TransactionType.income)
    )
    expenses = db.scalar(
        select(func.coalesce(func.sum(Transaction.amount), 0)).where(
            *base_filters, Transaction.type == TransactionType.expense
        )
    )
    category_rows = db.execute(
        select(Category.id, Category.name, Category.color, func.coalesce(func.sum(Transaction.amount), 0))
        .join(Transaction, Transaction.category_id == Category.id)
        .where(*base_filters, Transaction.type == TransactionType.expense)
        .group_by(Category.id)
        .order_by(func.sum(Transaction.amount).desc())
    ).all()

    income_total = Decimal(income or 0)
    expense_total = Decimal(expenses or 0)
    return MonthlySummary(
        income=income_total,
        expenses=expense_total,
        balance=income_total - expense_total,
        by_category=[
            CategorySpend(category_id=row[0], name=row[1], color=row[2], total=Decimal(row[3] or 0))
            for row in category_rows
        ],
    )
