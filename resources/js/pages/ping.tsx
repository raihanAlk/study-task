import { Head } from '@inertiajs/react';
 interface Pingprops{
    message: string;
    timestamp: string;
 }

 export default function ping({ message, timestamp}: Pingprops) {
    return (
        <>
         <Head title="Ping Test" />
            <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
                <div className="bg-white rounded-xl shadow-md p-6 max-w-md w-full border border-slate-200">
                    <h1 className="text-2xl font-bold text-slate-800">
                        Koneksi Berhasil!
                    </h1>
                    <p className="mt-2 text-slate-600">{message}</p>
                    <p className="mt-4 text-xs text-slate-400">
                        Waktu server: {timestamp}
                    </p>
                </div>
            </div>
        </>
    );
}