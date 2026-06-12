from datetime import date, datetime
from decimal import Decimal
from typing import Optional

from pydantic import BaseModel, Field

from app.models.transaction import TransactionType
from app.schemas.category import CategoryRead


class TransactionBase(BaseModel):
    category_id: int
    amount: Decimal = Field(gt=0, max_digits=12, decimal_places=2)
    type: TransactionType
    date: date
    note: Optional[str] = Field(default=None, max_length=500)


class TransactionCreate(TransactionBase):
    pass


class TransactionUpdate(BaseModel):
    category_id: Optional[int] = None
    amount: Optional[Decimal] = Field(default=None, gt=0, max_digits=12, decimal_places=2)
    type: Optional[TransactionType] = None
    date: Optional[date] = None
    note: Optional[str] = Field(default=None, max_length=500)


class TransactionRead(TransactionBase):
    id: int
    created_at: datetime
    category: CategoryRead

    model_config = {"from_attributes": True}
