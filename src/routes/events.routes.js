
import { Router } from 'express';
import { getAllEvent, createEvent, updateEvent, getEventById} from '../controllers/events.controller.js'; 
import { passportAuth } from '../middlewares/passport.middleware.js';
import { authorizeRoles, authorizeEventOwnerOrAdmin} from '../middlewares/authorize.middlewares.js';

const router = Router();


router.post('/', passportAuth (  //agregar eventos: pueden hacerlo admin y organizer
  'current', {
    session: false
  }), 
  authorizeRoles('admin', 'organizer'),
  createEvent
  );

router.get('/', passportAuth (  //consultar eventos: pueden hacerlo los 3 roles
  'current', {
    session: false
  }), 
  authorizeRoles('admin', 'user', 'organizer'),
  getAllEvent
)

router.get('/:eventId', passportAuth (  //consultar evento específico: pueden hacerlo los 3 roles
  'current', {
    session: false
  }), 
  authorizeRoles('admin', 'user', 'organizer'),
  getEventById
)


router.put( '/:eventId', passportAuth(  //actualizar eventos: pueden hacerlo admin y organizer, pero el organizer solo puede actualizar sus propios eventos
  'current', {
    session: false
  }),
  authorizeRoles('admin', 'organizer'),
  authorizeEventOwnerOrAdmin, updateEvent
);


export default router;


/*
✅POST	/api/events	organizer, admin
✅GET	/api/events	público
✅GET	/api/events/:id	público
✅PUT	/api/events/:id	dueño del evento o admin
PATCH	/api/events/:id/status	dueño del evento o admin
Cancelar = cambiar status a cancelled; no se eliminan físicamente

Validaciones de negocio (en la capa services, no en las rutas)
No permitir fecha pasada al crear (validacion en el modelo)
No permitir publicar eventos ya finalizados o cancelados
Rechazar capacity ≤ 0 o price < 0

Listado con filtros (GET /api/events)
Filtra por: status, category, location, rango de fechas (dateFrom, dateTo)
Soporta paginación (page, limit)
Soporta ordenamiento (ej. sort=date)
Respuesta incluye: data, page, limit, total, totalPages
Arquitectura

Lógica de negocio en services; acceso a datos en repositories/DAO; controllers solo manejan request/response
*/

/*
const canManageEvents = [passportAuth('current'), authorizeRoles('organizer', 'admin')];

router.get('/', EventsController.getAll);
router.get('/:id', EventsController.getById);
router.post('/', ...canManageEvents, EventsController.create);
// router.put('/:id', ...canManageEvents, EventsController.update);
// router.patch('/:id/status', ...canManageEvents, EventsController.changeStatus);
*/
