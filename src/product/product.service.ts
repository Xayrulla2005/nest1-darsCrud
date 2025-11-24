import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductDto } from "./dto/create.product.dto";

@Injectable()

export class ProductService{
  private items:any=[
    {
      id:1,
      title:"a"
    },
    {
      id:2,
      title:"b"
    },
    {
      id:3,
      title:"c"
    },
    {
      id:4,
      title:"d"
    },
  ]

  async getAllItems(){
    return this.items
  }
  async getOneItems(id:number){
    const item=this.items.find((element:any)=>element.id===id)
    if (!item) throw new NotFoundException("Item not found")
    return item
  }
  async addItems(createProductDto:CreateProductDto){
    return this.items.push(createProductDto)
  }
  async updateItems(id:number,createProductDto:Partial<CreateProductDto>){
   const item =this.items.findIndex((element:any)=> element.id===id)
   if (item=== -1) throw new NotFoundException("Item not found")
    this.items[item]=createProductDto
    return {message:"Updated"}
  }

  async deleteItems(id:number){
    const item =this.items.findIndex((element:any)=> element.id===id)
    this.items.splice(item,1)
    return {message:"delete"}
  }
}