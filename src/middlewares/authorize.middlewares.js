import { EventModel } from '../models/events.model.js';

export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
      status: 'error',
      message: 'No autenticado'
      })
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
      status: 'error',
      message: 'No tenés permisos para realizar esta acción'
      })
    }
    next()
    }
}

export const authorizeEventOwnerOrAdmin = async (req, res, next) => {
  const { eventId } = req.params
  const event = await EventModel.findById(eventId)
  if (!event) {
    return res.status(404).json({
      status: 'error',
      message: 'Evento no encontrado'
      })
    }
  const isAdmin = req.user.role === 'admin'
  const isOwner = event.createdBy.toString() === req.user._id.toString()
  if (!isAdmin && !isOwner) {
    return res.status(403).json({
      status: 'error',
      message: 'No tenés permisos para modificar este evento'
      })
  }
  req.event = event
  next()
}

export const authorizeUserViewAdmin = async (req, res, next) => {
  const event = await EventModel.findById(eventId)
  if (!event) {
    return res.status(404).json({
      status: 'error',
      message: 'Evento no encontrado'
      })
    }
  const isAdmin = req.user.role === 'admin'
  const isOwner = event.createdBy.toString() === req.user._id.toString()
  if (!isAdmin && !isOwner) {
    return res.status(403).json({
      status: 'error',
      message: 'No tenés permisos para modificar este evento'
      })
  }
  req.event = event
  next()
}