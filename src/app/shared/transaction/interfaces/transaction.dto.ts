import {Transaction} from '~/shared/transaction/interfaces/transaction.interface';

export type TransactionPayloadDto = Omit<Transaction, 'id'>;
