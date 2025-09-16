import Note from './noteModel.js'
import { NotePost } from './notePostgreModel.js'
import { containerClient } from '../../config/BlobConfig.js'

const notes = [
  {
    title: 'Notes title one',
    description: 'Description one',
    photo: '',
    id: 1,
  },
  {
    title: 'Notes title 2',
    description: 'Description 2',
    phtot: '',
    id: 2,
  },
]

export const fetchNotes = async (req, res) => {
  try {
    // const postNotes = await NotePost.fin
    const notes = await Note.find({})
    const notePost = await NotePost.findAll()
    res.json(notePost)
  } catch (error) {
    console.log(error, 'error finding notesLost')
  }
}

export const createNotes = async (req, res) => {
  try {
    const blobName = Date.now() + '-' + '1'
    const blockBlobClient = containerClient.getBlockBlobClient(blobName)

    // upload buffer to blob
    await blockBlobClient.uploadData(req.file.buffer)

    // URL of uploaded file
    const fileUrl = blockBlobClient.url
    console.log(fileUrl)
    if (fileUrl) {
      const data = {
        title: req.body.title,
        description: req.body.description,
        photo: fileUrl,
      }
      const newNotePost = await NotePost.create(data)
      const newNote = new Note(data)
      await newNote.save()
      res.status(201).json(newNotePost)
    } else {
      res.status(500)
    }
  } catch (error) {
    console.log(error)
  }
}
