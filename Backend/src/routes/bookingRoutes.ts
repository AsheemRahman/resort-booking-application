import { Router } from 'express';
import { controllerInstance } from '../dependencyInjection/bookingDI';
import validate from '../middleware/validate';
import { bookingValidation } from '../utils/bookingValidation';

const router = Router();


//--------------------------- Authentification routes ---------------------------

router.post('/', validate(bookingValidation), controllerInstance.createBooking.bind(controllerInstance));
router.get('/', controllerInstance.listBooking.bind(controllerInstance));



export default router;