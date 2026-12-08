import { AppLink } from './AppLink'

const DEFAULT_DESCRIPTION =
  'Odio et unde deleniti. Deserunt numquam exercitationem. Officiis quo odio sint voluptas consequatur ut a odio voluptatem. Sit dolorum debitis veritatis natus dolores. Quasi ratione sint. Sit quaerat ipsum dolorem.'

type PageTitleProps = {
  heading: string
  current: string
  description?: string
}

export function PageTitle({ heading, current, description = DEFAULT_DESCRIPTION }: PageTitleProps) {
  return (
    <div className="page-title">
      <div className="heading">
        <div className="container">
          <div className="row d-flex justify-content-center text-center">
            <div className="col-lg-8">
              <h1 className="heading-title">{heading}</h1>
              <p className="mb-0">{description}</p>
            </div>
          </div>
        </div>
      </div>
      <nav className="breadcrumbs">
        <div className="container">
          <ol>
            <li>
              <AppLink to="/">Home</AppLink>
            </li>
            <li className="current">{current}</li>
          </ol>
        </div>
      </nav>
    </div>
  )
}
