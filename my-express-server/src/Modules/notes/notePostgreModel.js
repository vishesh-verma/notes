import { sequelize } from '../../config/postGres.js'
import { DataTypes } from '@sequelize/core'

export const NotePost = sequelize.define('Note', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  title: { type: DataTypes.STRING },
  description: { type: DataTypes.STRING },
  photo: { type: DataTypes.STRING },
})
