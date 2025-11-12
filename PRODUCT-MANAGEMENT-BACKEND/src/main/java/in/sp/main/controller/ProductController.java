package in.sp.main.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import in.sp.main.model.product;
import in.sp.main.service.ProductService;

@RestController
public class ProductController
{
	@Autowired
	private ProductService prdserv;
   
	@PostMapping("/saveproduct")
	public ResponseEntity<?> saveprd(@RequestBody product prd)
	{
		return new ResponseEntity<>(prdserv.saveproduct(prd),HttpStatus.CREATED);
	}
	
	@GetMapping("/")
	public ResponseEntity<?> getallprd()
	{
		return new ResponseEntity<>(prdserv.getallproduct(),HttpStatus.OK);
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<?> getprdbyid(@PathVariable Integer id)
	{
		return new ResponseEntity<>(prdserv.getproductbyid(id),HttpStatus.OK);
	}
	
	@GetMapping("/deleteproduct/{id}")
	public ResponseEntity<?> deleteprd(@PathVariable Integer id)
	{
		return new ResponseEntity<>(prdserv.deleteproduct(id),HttpStatus.OK);
	}
	
	@PostMapping("/editproduct/{id}")
	public ResponseEntity<?> editprd(@RequestBody product prd,@PathVariable Integer id)
	{
		return new ResponseEntity<>(prdserv.saveproduct(prd),HttpStatus.CREATED);
	}
}
