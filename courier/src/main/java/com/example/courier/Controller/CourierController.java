
package com.example.courier.Controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.courier.Model.CourierEntity;
import com.example.courier.Service.CourierService;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api")
public class CourierController {

    private CourierService service;

    public CourierController(CourierService service) {
        this.service = service;
    }

    @PostMapping("/couriers")
    public CourierEntity addCourier(@RequestBody CourierEntity courier) {
        return service.addCourier(courier);
    }

    @GetMapping("/couriers")
    public List<CourierEntity> display() {
        return service.displayAll();
    }

    @GetMapping("/couriers/{id}")
    public CourierEntity getCourierById(@PathVariable Long id) {
        return service.getCourierById(id);
    }

    @PutMapping("/couriers/{id}")
    public CourierEntity updateCourier(@PathVariable Long id,
            @RequestBody CourierEntity courier) {
        return service.updateCourier(id, courier);
    }

    @DeleteMapping("/couriers/{id}")
    public String deleteCourier(@PathVariable Long id) {
        try {
            service.deleteCourier(id);
            return "deleted successfully";
        } catch (Exception e) {
            return "something wrong";
        }
    }
}
