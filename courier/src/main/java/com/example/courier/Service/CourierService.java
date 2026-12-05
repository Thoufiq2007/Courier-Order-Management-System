
package com.example.courier.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.courier.DAO.CourierDao;
import com.example.courier.Model.CourierEntity;

@Service
public class CourierService {

    private CourierDao dao;

    public CourierService(CourierDao dao) {
        this.dao = dao;
    }

    public CourierEntity addCourier(CourierEntity courier) {
        return dao.addCourier(courier);
    }

    public List<CourierEntity> displayAll() {
        return dao.displayAll();
    }

    public CourierEntity getCourierById(Long id) {
        return dao.getCourierById(id);
    }

    public CourierEntity updateCourier(Long id, CourierEntity courier) {
        return dao.updateCourier(id, courier);
    }

    public void deleteCourier(Long id) {
        dao.deleteCourier(id);
    }
}
