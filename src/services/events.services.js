
import { EventRepository } from '../repositories/events.repository.js';

export class EventService {
  constructor(eventRepository = new EventRepository()) {
    this.eventRepository = eventRepository;
  }

  async getAllEvent(query={}) {
    //console.log('Query parameters in event service:', query); // Log the query parameters for debugging
    const filter = buildFilter(query);
    //console.log('Filter in getAllEvent:', filter); // Log the filter for debugging
    const { page, limit, skip } = buildPagination(query);
    const data = await this.eventRepository.getAllEvent(filter, { skip, limit });
    const total = await this.eventRepository.count(filter);
    const totalPages = Math.ceil(total / limit);
    const hasPrevPage = page > 1;
    const hasNextPage = page < totalPages;
    const prevPage = hasPrevPage ? page - 1 : null;
    const nextPage = hasNextPage ? page + 1 : null;
    return {
      data,
      total,
      totalPages,
      page,
      limit,
      hasPrevPage,
      hasNextPage,
      prevPage,
      nextPage
    };
  };
  

  async createEvent(data) {
    return this.eventRepository.create(data);
  }

  async getEventById(eventId){
    const event = await this.eventRepository.getEventById(eventId);
    return event;
  }
  
  async updateEvent(eventId, data) {
    return this.eventRepository.update(eventId, data);
  }

}

const buildFilter = ({ status, location, dateFrom, dateTo }) => {
  const filter = {};
  if (status) {
    filter.status = status;
  }
  if (location) {
    filter.location = { $regex: location, $options: 'i' };
  }
  if (dateFrom || dateTo) {
    filter.date = {};
    if (dateFrom) filter.date.$gte = dateFrom;
    if (dateTo) filter.date.$lte = dateTo;
  }
  //console.log('Filter built:', filter); // Log the filter for debugging
  return filter;
};

const buildPagination = ({ page, limit }) => {
  const pageNumber = parseInt(page);
  const limitNumber = parseInt(limit);
  //console.log('Pagination built:', { page: pageNumber, limit: limitNumber, skip: (pageNumber - 1) * limitNumber }); // Log the pagination for debugging

  return { page: pageNumber, limit: limitNumber, skip: (pageNumber - 1) * limitNumber };
};

export const serviceEvent = new EventService();

