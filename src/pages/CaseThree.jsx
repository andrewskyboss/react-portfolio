import '../css/CaseThree.css'
import SectionTitle from '../components/SectionTitle/SectionTitle'
import TwoColumnContentBlock from '../components/TwoColumnContentBlock/TwoColumnContentBlock'
import { caseTwoDataOne } from '../components/TwoColumnContentBlock/twoColumnBlocksData'

function CaseThree() {
    return <>
        <div className='caseThree'>
            <section className='container-fluid section-module top-section no-animation'>
                <SectionTitle
                    title="Adrift Hospitality"
                    subtitle="Booking Engine Design & Frontend Project"
                />
                <TwoColumnContentBlock
                    {...caseTwoDataOne}
                    reverseOnMobile={false}
                />
            </section>

        </div>
    </>
}
export default CaseThree