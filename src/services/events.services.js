
import { EventRepository } from '../repositories/events.repository.js';

export class EventService {
  constructor(eventRepository = new EventRepository()) {
    this.eventRepository = eventRepository;
  }

  async getAllEvent() {
    return await this.eventRepository.getAllEvent();
  }

  async createEvent(data) {
    return this.eventRepository.create(data);
  }

  async getEventById(eventId){
    console.log('getEventById service called with eventId:', eventId);
    const event = await this.eventRepository.getEventById(eventId);
    return event;
  }
  
  async updateEvent(eventId, data) {
    return this.eventRepository.update(eventId, data);
  }

}

export const serviceEvent = new EventService();