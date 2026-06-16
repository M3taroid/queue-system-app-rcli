export { default as http } from './httpService'

export {
    UseGetServiceDetail,
    UseGetServices,
    UseGetOpenServices,
    UseGetOpenAppConfig
} from "./requests/ServicesQueries"

export {
    UseAddOpenTicket
} from "./requests/TicketsQueries"

export {
    addTicketDocument,
    deleteTicketsDocument,
    updateTicketDocument,
    hotGetTodayTicketsDocByService,
    UseAddTicketDocument,
    hotGetLastTicketsDocByServiceAndDate
} from "./documents/TicketsDocuments"