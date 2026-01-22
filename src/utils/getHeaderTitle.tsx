const getActiveRoute = (state) => {
  if (!state || !state.routes || state.routes.length === 0) return null
  const route = state.routes[state.index]
  if (route.state) {
    return getActiveRoute(route.state)

  }
  return route
}
const getHeaderTitle = (state) => {
  const activeRoute = getActiveRoute(state)
  
  if (!activeRoute) {
    console.log('there is not any active route')
    return
  }
  if (activeRoute.params && activeRoute.params.headerTitle) {
    return activeRoute.params.headerTitle
    //setHeaderTitle(activeRoute.params.headerTitle)
  } else {
    //setHeaderTitle(activeRoute.name)
    return activeRoute.name
  }
};
export default getHeaderTitle;
/*
 const getActiveRoute = (state) => {
  if (!state || !state.routes || state.routes.length === 0) return null
  const route = state.routes[state.index]
  if (route.state) {
    return getActiveRoute(route.state)
  }
  return route
};

const getHeaderTitle = (state, setHeaderTitle) => {
  const activeRoute = getActiveRoute(state)
  if (!activeRoute) return;
  if (activeRoute.params && activeRoute.params.headerTitle) {
    setHeaderTitle(activeRoute.params.headerTitle)
  } else {
    setHeaderTitle(activeRoute.name)
  }
}
export default getHeaderTitle;*/