import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

export default function SkeletonApp ({ count }) {
    return (
        <Skeleton count={count} />
    )
}