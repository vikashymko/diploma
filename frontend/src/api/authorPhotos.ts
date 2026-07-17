import api from "./axios"

export type AuthorPhotoSuggestion = {
  title: string
  photoUrl: string
  source: "Wikipedia"
}

export const searchAuthorPhotos = async (
  authorName: string
): Promise<AuthorPhotoSuggestion[]> => {
  const response = await fetch(
    `https://uk.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrsearch=${encodeURIComponent(
      authorName
    )}&gsrlimit=8&prop=pageimages&piprop=thumbnail&pithumbsize=500`
  )

  const data = await response.json()

  const pages = data.query?.pages ? Object.values(data.query.pages) : []

  return pages
    .filter((page: any) => page.thumbnail?.source)
    .map((page: any) => ({
      title: page.title,
      photoUrl: page.thumbnail.source,
      source: "Wikipedia",
    }))
}

export const uploadAuthorPhoto = async (file: File): Promise<string> => {
  const formData = new FormData()
  formData.append("file", file)

  const response = await api.post("/api/admin/uploads/cover", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  })

  return response.data
}