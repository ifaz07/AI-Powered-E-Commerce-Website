import { useMemo } from 'react'
import { useApplications } from './useApplications.js'
import { useCustomers } from './useCustomers.js'
import { useMerchants } from './useMerchants.js'
import { useOrders } from './useOrders.js'

// The small numbers next to the menu tabs.
export function useNavCounts() {
  const merchants = useMerchants()
  const applications = useApplications()
  const orders = useOrders()
  const customers = useCustomers()

  return useMemo(
    () => ({
      merchants: merchants.length,
      applications: applications.filter((application) => application.stage !== 'archived').length,
      orders: orders.filter((order) => order.status !== 'delivered').length,
      customers: customers.length,
    }),
    [merchants, applications, orders, customers],
  )
}
