import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'contact_messages', underscored: true, timestamps: true })
export class ContactMessage extends Model {
  @Column({ type: DataType.STRING(120), allowNull: false })
  declare name: string;

  @Column({ type: DataType.STRING(254), allowNull: false })
  declare email: string;

  @Column({ type: DataType.STRING(40), allowNull: true })
  declare phone: string | null;

  @Column({ type: DataType.STRING(80), allowNull: true })
  declare topic: string | null;

  @Column({ type: DataType.TEXT, allowNull: false })
  declare message: string;

  @Column({ type: DataType.BOOLEAN, allowNull: false, defaultValue: false })
  declare emailSent: boolean;
}
