import {serviceEvent} from '../services/events.services.js';

export const getAllEvent = async (req, res) => {
  try {
    const result = await serviceEvent.getAllEvent(req.query);
    res.status(200).json({
      status: 'success',
      payload: result
    });
  } catch (error) {
    res.status(error.statusCode ?? 500).json({
      status: 'error',
      message: error.message
    });
  }
};

export const getEventById = async (req, res) => {
  try {
    const { eventId } = req.params;
    const result = await serviceEvent.getEventById(eventId);

    res.status(200).json({
      status: 'success',
      payload: result
    });

  } catch (error) {
    res.status(404).json({
      status: 'error',
      message: "Evento no encontrado"
    });
  }
};

export const createEvent = async (req, res) => {
  try {
    const {title,
    description,
    date,
    location,
    capacity,
    category,
    price,
    status} = req.body

    if (!title || !location || !capacity) {
      return res
        .status(400)
        .json({ status: 'error', message: 'Faltan campos obligatorios' });
    }

    const newEvent = await serviceEvent.createEvent(req.body);
    return res.status(201).json({
      status: 'success',
      payload: newEvent
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
};

export const updateEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const updatedEvent = await serviceEvent.updateEvent(eventId, req.body);
    res.status(200).json({ status: 'success', payload: updatedEvent });
  } catch (error) {
    res.status(error.statusCode ?? 500).json({ status: 'error', message: error.message });
  }
};

export const patchEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { status } = req.body;
    const event = await serviceEvent.patchEvent(eventId, status);
    if (!event) {
      return res.status(404).json({
        status: 'error',
        message: 'Evento no encontrado'
      });
    }
    res.status(200).json({
      status: 'success',
      data: event
    });

  } catch (error) {
    res.status(400).json({
      status: 'error',
      message: error.message
    });
  }
};