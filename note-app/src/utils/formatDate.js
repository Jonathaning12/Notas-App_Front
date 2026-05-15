import {format} from 'date-fns'
import {es} from 'date-fns/locale'

const formatData = (isotring) => {
    const date = new Date(isotring)
    return format(date, "dd 'de' MMMM 'de' yyyy", { locale: es })
}


export default formatData