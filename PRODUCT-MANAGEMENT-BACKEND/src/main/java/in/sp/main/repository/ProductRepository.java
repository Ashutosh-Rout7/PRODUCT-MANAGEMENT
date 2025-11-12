package in.sp.main.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import in.sp.main.model.product;

@Repository
public interface ProductRepository extends JpaRepository<product,Integer>
{
  //
}
