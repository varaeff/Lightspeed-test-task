const removeSample = (name: string) => {
  return name.replace(/^SAMPLE\.\s*/, '')
}

export default removeSample
