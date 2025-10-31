import {TransactionType} from '~/shared/transaction/enums/transaction-type';

export interface Transaction {}

export interface TransactionPayloadDto {
  id?: number;
  title: string;
  value: number;
  type: TransactionType;
}
