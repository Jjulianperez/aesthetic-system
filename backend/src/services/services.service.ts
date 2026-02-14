import { Service } from "../models/service.model"
import { randomUUID } from "crypto"

const services: Service[] = []

export const ServicesService = {
  getAll(): Service[] {
    return services.filter(service => service.isActive)
  },

  create(data: Omit<Service, "id" | "isActive">): Service {
    const newService: Service = {
      id: randomUUID(),
      isActive: true,
      ...data
    }

    services.push(newService)
    return newService
  },

  delete(id: string): Service | null {
    const index = services.findIndex(
      service => service.id === id && service.isActive
    )

    if (index === -1) {
      return null
    }

    services[index].isActive = false
    return services[index]
  },

  update(
    id: string,
    data: Partial<Omit<Service, "id" | "isActive">>
  ): Service | null {
    const index = services.findIndex(
      service => service.id === id && service.isActive
    )

    if (index === -1) {
      return null
    }

    services[index] = {
      ...services[index],
      ...data
    }

    return services[index]
  }
}
