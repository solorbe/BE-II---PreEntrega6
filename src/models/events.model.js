import mongoose from 'mongoose';
const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    date: { type: Date, required: true,  validate: {
      validator: function (value) {
      return value >= new Date();
      },
      message: 'La fecha no puede ser anterior a la fecha actual'
      } 
    },
    location: { type: String, required: true },
    capacity: { type: Number, required: true,  validate: {
      validator: function (value) {
      return value >= 1;
      },
      message: 'La capacidad no puede ser menor a 1'
      }  },
    category: {type: String, required: true, default: 'general'},
    price: { type: Number, required: true,  validate: {
      validator: function (value) {
      return value > 0;
      },
      message: 'La precio no puede ser negativo'
      }  },
    status: {
      type: String,
      enum: ['draft', 'published', 'cancelled', 'finished'],
      default: 'draft',
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true },
);

export const EventModel = mongoose.model('events', eventSchema);

//category: general, music, sports, arts, technology, food, fashion, health, education, business