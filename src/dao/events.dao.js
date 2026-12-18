//import mongoose from 'mongoose';
import { EventModel } from '../models/events.model.js';

export class EventDao {
  async getAllEvent(filter, { skip, limit }) {
    //console.log("EventModel", skip, limit); // Log the skip and limit values for debugging
    return await EventModel.find(filter)
      .populate('createdBy', 'first_name last_name email')
      .skip(skip)
      .limit(limit)
  };    

  async count(filter) {
    return await EventModel.countDocuments(filter);
  }

  async getEventById(eventId) {
    return EventModel.findById(eventId);
  }

  async create(data) {
    return EventModel.create(data);
  }
  
  async findByIdAndUpdate(eventId, data, options) {
    return EventModel.findByIdAndUpdate(eventId, data, options);
  }

}