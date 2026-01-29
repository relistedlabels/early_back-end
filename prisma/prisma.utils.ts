
export function connectId(id: string) {
  return { connect: { id } };
}

export const createAttachmentsData = (uploadIds?: string[]) => {
  if (!uploadIds || uploadIds.length === 0) return undefined;
  
  return {
    create: {
      uploads: {
        connect: uploadIds.map((id) => ({ id }))
      }
    }
  };
};

export const createAttachments = createAttachmentsData;
