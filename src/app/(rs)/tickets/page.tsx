import React from 'react'
import TicketSearch from '@/app/(rs)/tickets/TicketSearch'
import { getOpenTickets } from '@/lib/queries/getOpenTickets'
import { getTicketSearchResult } from '@/lib/queries/getTicketsSearchResults'
import TicketTable from "@/app/(rs)/tickets/TicketTable"

export const metadata = {
  title: "Tickets Page",
}

async function Tickets({ searchParams }: { searchParams: Promise<{ [key: string]: string }> }) {
  const { searchText } = await searchParams

  if (!searchText) {

    const results = await getOpenTickets()

    return (
      <>
        <TicketSearch />
        {results.length ? <TicketTable data={results} /> :  <p className="mt-4">No open tickets found</p>}
      </>
    )
  }

  const results = await getTicketSearchResult(searchText)

  return (
    <>
      <TicketSearch />
      {results.length ? <TicketTable data={results} /> :  <p className="mt-4">No results found</p>}
    </>
  )
}

export default Tickets