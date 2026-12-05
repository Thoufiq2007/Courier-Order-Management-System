
package com.example.courier.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.courier.Model.CourierEntity;

public interface CourierRepository extends JpaRepository<CourierEntity, Long> {

}
