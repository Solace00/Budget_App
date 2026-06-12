from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.auth import get_current_user
from app.db.session import get_db
from app.models.category import Category
from app.models.user import User
from app.schemas.category import CategoryCreate, CategoryRead

router = APIRouter(prefix="/categories", tags=["categories"])


@router.get("", response_model=list[CategoryRead])
def list_categories(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)) -> list[Category]:
    return list(db.scalars(select(Category).where(Category.user_id == current_user.id).order_by(Category.name)))


@router.post("", response_model=CategoryRead, status_code=201)
def create_category(
    payload: CategoryCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
) -> Category:
    category = Category(user_id=current_user.id, **payload.model_dump(), is_default=False)
    db.add(category)
    db.commit()
    db.refresh(category)
    return category
