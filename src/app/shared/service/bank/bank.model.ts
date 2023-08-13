import { Identifiable } from "../../common/base-entity";
import { BankDTO, CarsDTO } from "../../openapi";
import { BankState } from "./bank.store";



export interface Bank extends Identifiable<BankState> {
  id?: number;
  receiverId?: string;
  receiverName?: string;
  senderId?: string;
  senderName?: string;
  date?: Date;
  value?: number;
  type?: string;
}
export function toBanks(dtos: BankDTO[]): Bank[] {
  return dtos.map(dto => toBank(dto));
}
export function toBank(dto: BankDTO): Bank {
  return {
    id: dto.id,
    receiverId: dto.receiverId,
    receiverName: dto.receiverName,
    senderId: dto.senderId,
    senderName: dto.senderName,
    date: dto.date,
    value: dto.value,
    type: dto.type,
  } as Bank;
}
