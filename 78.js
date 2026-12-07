function diff(oldNode, newNode) {
  if (!oldNode) return { type: 'CREATE', newNode };
  if (!newNode) return { type: 'REMOVE' };
  if (oldNode.type !== newNode.type) return { type: 'REPLACE', newNode };
  return { type: 'UPDATE', props: newNode.props };
}
