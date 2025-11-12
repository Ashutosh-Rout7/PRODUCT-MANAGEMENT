package in.sp.main.service;

import java.util.List;

import in.sp.main.model.product;

public interface ProductService 
{
   public product saveproduct(product prd);
   
   public List<product> getallproduct();
   
   public product getproductbyid(Integer id);
   
   public String deleteproduct(Integer id);
   
   public product editproduct(product prd,Integer id);
}
