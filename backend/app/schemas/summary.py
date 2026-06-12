from decimal import Decimal

from pydantic import BaseModel


class CategorySpend(BaseModel):
    category_id: int
    name: str
    color: str
    total: Decimal


class MonthlySummary(BaseModel):
    income: Decimal
    expenses: Decimal
    balance: Decimal
    by_category: list[CategorySpend]
