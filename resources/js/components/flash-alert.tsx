interface flashAlertProps {
    message?: string | null;
}

export default function flashALert({ message }: flashAlertProps) {
    if (!message) {
        return null;
    }
    return (
        <div>

        </div>
    );
}