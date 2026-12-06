// AppSync list queries return one page at a time (DynamoDB stops each page at 1MB,
// so large avatar images can cut a page to ~25 items). Keep following nextToken
// until every record has been loaded.
export async function listAll(client, query, key, variables = {}) {
  const items = []
  let nextToken = null
  do {
    const res = await client.graphql({ query, variables: { limit: 1000, ...variables, nextToken } })
    const page = res.data[key]
    items.push(...(page.items || []).filter(Boolean))
    nextToken = page.nextToken
  } while (nextToken)
  return items
}
