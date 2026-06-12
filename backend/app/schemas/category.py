from pydantic import BaseModel, Field


class CategoryCreate(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    color: str = Field(default="#2563eb", pattern=r"^#[0-9a-fA-F]{6}$")
    icon: str = Field(default="circle", max_length=40)


class CategoryRead(CategoryCreate):
    id: int
    is_default: bool

    model_config = {"from_attributes": True}
