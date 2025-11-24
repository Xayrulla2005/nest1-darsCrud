import { Body, Controller, Delete, Get, HttpCode, Param, Post, Put } from "@nestjs/common";
import { ProductService } from "./product.service";
import { CreateProductDto } from "./dto/create.product.dto";

@Controller("product")
export class ProductController{
  constructor(private productService:ProductService){}

  @HttpCode(200)
  @Get("getAll")
  getAllItems(){
    return this.productService.getAllItems()
  }
  @HttpCode(200)
  @Get("getOne/:id")
  getOneItems(@Param("id")id:string){
    return this.productService.getOneItems(+id

    )
  }
  @HttpCode(201)
  @Post("add")
  addItems(@Body() createProductDto:CreateProductDto){
    this.productService.addItems(createProductDto)
    return ("Added new item")
  }
  @HttpCode(200)
   @Put("update/:id")
  updateItems(@Param("id")id:string, @Body() createProductDto:CreateProductDto){
    return  this.productService.updateItems(+id,createProductDto)
  }
   @HttpCode(200)
   @Delete("delete/:id")
  deleteItems(@Param("id")id:string){
    return  this.productService.deleteItems(+id)
  }
}