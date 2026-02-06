import { HeaderComponent } from '../components/Header'

export function HomePage() {
  return (
    <section>
      <HeaderComponent
        title="Welcome to the University of Cabuyao Student Info App"
        subtitle="Manage and view basic student information in one place."
      />
      <p>
        This site is powered by Founders of <strong>SDMK</strong> 
      </p>
      <p>
        Navigate to the <strong>Students</strong> page to see a list of students and their informations.
      </p>
    </section>
  )
}

