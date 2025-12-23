import React from 'react';
import { Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const MobileStickyBooking = () => {
    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ delay: 1 }}
            className="md:hidden fixed bottom-6 left-6 right-6 z-50 pointer-events-none"
        >
            <button className="w-full bg-rose-500 text-white py-4 rounded-full shadow-xl font-bold tracking-widest uppercase text-sm flex items-center justify-center gap-2 pointer-events-auto active:scale-95 transition-transform">
                <Calendar size={18} />
                Book Appointment
            </button>
        </motion.div>
    );
};

export default MobileStickyBooking;
