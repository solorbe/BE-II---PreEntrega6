import { EventDao } from '../dao/events.dao.js';

export class EventRepository {
  constructor(dao = new EventDao()) {
    this.dao = dao;
  }
  async getAllEvent() {
    return this.dao.getAllEvent();
  }
  async getEventById(eventId) {
    return this.dao.getEventById(eventId);
  }
  async create(data) {
    return this.dao.create(data);
  }
  async update(eventId, data) {
    return this.dao.findByIdAndUpdate(eventId, data, { new: true });
  }
}

