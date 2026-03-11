import { Accordion, AccordionTab } from 'primereact/accordion'

const AccordionHome = () => {
    return (
        <div className="card" style={{ padding: '1rem' }}>
            <Accordion activeIndex={-1}>

                <AccordionTab
                    header="Where can I see my projects?"
                >
                    <p style={{ color: 'var(--yellow-600)', lineHeight: 1.6 }}>
                        To see your projects, go to the Projects tab.<br />
                        You will find all your active and completed projects there.<br />
                        Click on a project to view its details.
                    </p>
                </AccordionTab>

                <AccordionTab
                    header="How can I create a new project?"
                >
                    <p style={{ color: 'var(--yellow-600)', lineHeight: 1.6 }}>
                        Click the "Create New Project" button on the homepage.<br />
                        Fill in the project name, description, and priority.<br />
                        Save the project to see it appear in your Projects list.
                    </p>
                </AccordionTab>

                <AccordionTab
                    header="How do I update a task?"
                >
                    <p style={{ color: 'var(--yellow-600)', lineHeight: 1.6 }}>
                        Go to the project that contains the task.<br />
                        Click on the task you want to update.<br />
                        Edit the fields and save your changes.
                    </p>
                </AccordionTab>

            </Accordion>
        </div>
    );
};

export default AccordionHome;