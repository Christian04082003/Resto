import express from "express";
import ErrorHandler from "../error/error.js";  
import { Reservation } from "../models/reservationSchema.js";

export const createReservation = async (req, res, next) => {
  try {
    const { firstname, lastname, email, phone, date, time } = req.body;
    
    if (!firstname || !lastname || !email || !phone || !date || !time) {
      return next(new ErrorHandler(" All fields are required", 400));
    }

    const reservation = await Reservation.create({
      firstname,
      lastname,
      email,
      phone,
      date,
      time
    });

    res.status(201).json({
      success: true,
      message: "Reservation created successfully",
      data: reservation
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      const validationErrors = Object.values(error.errors).map(err => err.message);
      return next(new ErrorHandler(validationErrors.join(", "), 400));
    }
    return next(new ErrorHandler(error.message, 500));
  }
};

export const getAllReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find();
    res.status(200).json({
      success: true,
      reservations
    });
  } catch (error) {
    return next(new ErrorHandler(error.message, 500));
  }
};