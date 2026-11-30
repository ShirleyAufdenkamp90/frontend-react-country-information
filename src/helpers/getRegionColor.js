function getRegionColor(region) {
    switch(region) {
        case 'Africa':
            return 'blue'
        case 'Americas':
            return 'green'
        case 'Asia':
            return 'red'
        case 'Europe':
            return 'orange'
        case 'Oceania':
            return 'purple'
        default:
            return 'default'
    }
}

export default getRegionColor