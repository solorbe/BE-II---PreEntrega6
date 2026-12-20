import { EventDao } from '../dao/events.dao.js';

export class EventRepository {
  constructor(dao = new EventDao()) {
    this.dao = dao;
  }
  async getAllEvent(filter, options) {
    return this.dao.getAllEvent(filter, options);
  }
  
  async count(filter) {
    return this.dao.count(filter);
  }
  async getEventById(eventId) {
    return this.dao.getEventById(eventId);
  }
  
  async create(data) {
    return this.dao.create(data);
  }
  async update(eventId, data) {
    return this.dao.findByIdAndUpdate(eventId, data, { returnDocument: 'after', runValidators: true });
  }

  async patch(id, status) {
    return await this.dao.findByIdAndUpdate(id,  {$set: {status} } ,
      {
        returnDocument: 'after',
        runValidators: true
      }
    );
  };
}

