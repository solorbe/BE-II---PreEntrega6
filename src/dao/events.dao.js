//import mongoose from 'mongoose';
import { EventModel } from '../models/events.model.js';

export class EventDao {
  async getAllEvent() {
    return EventModel.find();
  }

  async getEventById(eventId) {
    return EventModel.findById(eventId);
  }

  async getFutureEvents() {  //si necesitamos monstrar solo los eventos futuros, podemos usar este método
  return EventModel.find({
    date: { $gte: new Date() },
  }).sort({ date: 1 });
  }

  async create(data) {
    return EventModel.create(data);
  }
  
  async findByIdAndUpdate(eventId, data, options) {
    return EventModel.findByIdAndUpdate(eventId, data, options);
  }

}