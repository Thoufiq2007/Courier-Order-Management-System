
package com.example.courier.DAO;

import java.util.List;

import org.springframework.stereotype.Component;

import com.example.courier.Model.CourierEntity;
import com.example.courier.Repository.CourierRepository;

@Component
public class CourierDao {

    private final CourierRepository repository;

    public CourierDao(CourierRepository repository) {
        this.repository = repository;
    }

    public CourierEntity addCourier(CourierEntity courier) {
        return repository.save(courier);
    }

    public List<CourierEntity> displayAll() {
        return repository.findAll();
    }

    public CourierEntity getCourierById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public CourierEntity updateCourier(Long id, CourierEntity courier) {
        CourierEntity existing = repository.findById(id).orElseThrow();

        existing.setTrackingNumber(courier.getTrackingNumber());
        existing.setSenderName(courier.getSenderName());
        existing.setReceiverName(courier.getReceiverName());
        existing.setSenderAddress(courier.getSenderAddress());
        existing.setReceiverAddress(courier.getReceiverAddress());
        existing.setCourierStatus(courier.getCourierStatus());
        existing.setBookingDate(courier.getBookingDate());

        return repository.save(existing);
    }

    public void deleteCourier(Long id) {
        repository.deleteById(id);
    }
}
