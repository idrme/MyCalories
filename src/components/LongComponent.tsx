export async function LongComponent()
{

    await new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("ok");
        }, 2000)
    });

    return (
        <div>LOOOOOONG COMPONENT</div>
    )
}