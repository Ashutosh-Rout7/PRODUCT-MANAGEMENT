package in.sp.main.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import in.sp.main.model.product;
import in.sp.main.repository.ProductRepository;

@Service
public class ProductServiceimpl implements ProductService
{ 
	   @Autowired
      private ProductRepository prdrepo;
	   
	@Override
	public product saveproduct(product prd) {
		
		return prdrepo.save(prd);
	}

	@Override
	public List<product> getallproduct() {
		// TODO Auto-generated method stub
		return prdrepo.findAll();
	}

	@Override
	public product getproductbyid(Integer id) {
		// TODO Auto-generated method stub
		return prdrepo.findById(id).get();
	}

	@Override
	public String deleteproduct(Integer id) {
		// TODO Auto-generated method stub
	   product prd=prdrepo.findById(id).get();
	    if(prd !=null)
	    {
	    	prdrepo.delete(prd);
	    	return "product deleted";
	    }
	    return "deleted failed";
	}

	@Override
	public product editproduct(product prd, Integer id) 
	{
		//fetch data using id then set one by one:
		
		product oldprd=prdrepo.findById(id).get();
		  oldprd.setProductname(prd.getProductname());
		  oldprd.setDescription(prd.getDescription());
		  oldprd.setPrice(prd.getPrice());
		  oldprd.setStatus(prd.getStatus());
		
		return prdrepo.save(oldprd);
	}

}
