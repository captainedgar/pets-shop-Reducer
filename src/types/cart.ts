import type { Mypets } from "./mypet"

export type CartItem = Mypets & {
    quantity: number
}