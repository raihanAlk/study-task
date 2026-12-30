import { Head } from '@inertiajs/react';
 interface Pingprops{
    message: string;
    timestamp: string;
 }

 export default function ping({ message, timestamp}: Pingprops) {
    return (
        <>
         <Head title="Ping Test" />
            <div className="min-h-screen bg-canvas flex items-center justify-center p-6">
                <div className="bg-surface rounded-card border border-line shadow-card p-6 max-w-md w-full animate-fade-up">
                    <span className="inline-block bg-sage-soft text-sage border border-sage-ring rounded-pill px-3 py-1 text-xs font-mono">
                        tes
                    </span>
                    <h1 className="text-2xl font-bold text-ink mt-3">
                        Koneksi Berhasil!
                    </h1>
                    <p className="mt-2 text-muted text-sm leading-relaxed">
                        {message}
                    </p>
                    <p className="mt-4 pt-3 border-t border-line text-xs font-mono text-muted">
                        Server time: {timestamp}
                    </p>
                </div>
            </div>
        </>
    );
}