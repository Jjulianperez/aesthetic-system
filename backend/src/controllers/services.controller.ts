import { Request, Response } from "express"
import { ServicesService } from "../services/services.service"


// -----------------------------Obtener Servicios---------------------------------------------------

export const getServices = (_req: Request, res: Response) => {
  const services = ServicesService.getAll()
  res.json(services)
}

// ------------------------------Crear Servicio---------------------------------------------------

export const createService = (req: Request, res: Response) => {
  const { name, description, durationMinutes, price } = req.body

  if (!name || !durationMinutes || !price) {
    return res.status(400).json({
      message: "name, durationMinutes y price son obligatorios"
    })
  }

  const service = ServicesService.create({
    name,
    description,
    durationMinutes,
    price
  })

  res.status(201).json(service)
}

// ----------------------------------Eliminar Servicio-------------------------------------------------

export const deleteService = (req: Request, res: Response) => {
  const id = req.params.id as string

  const deleted = ServicesService.delete(id)

  if (!deleted) {
    return res.status(404).json({
      message: "Servicio no encontrado"
    })
  }

  res.json({
    message: "Servicio eliminado exitosamente"
  })
}

// ------------------------Actualizar Servicio----------------------------------------------------

export const updateService = (req: Request, res: Response) => {
  const id = req.params.id as string
  const { name, description, durationMinutes, price } = req.body

  const dataToUpdate: Partial<{
    name: string
    description?: string
    durationMinutes: number
    price: number
  }> = {}

  if (name !== undefined) dataToUpdate.name = name
  if (description !== undefined) dataToUpdate.description = description
  if (durationMinutes !== undefined) dataToUpdate.durationMinutes = durationMinutes
  if (price !== undefined) dataToUpdate.price = price

  if (Object.keys(dataToUpdate).length === 0) {
    return res.status(400).json({
      message: "No hay datos para actualizar"
    })
  }

  const updated = ServicesService.update(id, dataToUpdate)

  if (!updated) {
    return res.status(404).json({
      message: "Servicio no encontrado"
    })
  }

  res.json(updated)
}
