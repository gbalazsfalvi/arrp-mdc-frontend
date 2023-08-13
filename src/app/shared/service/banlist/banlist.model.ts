import { Identifiable } from "../../common/base-entity";
import { BanListDTO } from "../../openapi";
import { BanListState } from "./banlist.store";



export interface BanList extends Identifiable<BanListState> {
  id?: string;
  reason?: string;
  minute?: number;
  permanent?: number;
  playerIp?: string;
}
export function toBanLists(dtos: BanListDTO[]): BanList[] {
  return dtos.map(dto => toBanList(dto));
}
export function toBanList(userDTO: BanListDTO): BanList {
  return {
    id: userDTO.license,
    reason: userDTO.reason,
    minute: userDTO.minute,
    permanent: userDTO.permanent,
    playerIp:userDTO.playerIp,
   
  } as BanList;
}
