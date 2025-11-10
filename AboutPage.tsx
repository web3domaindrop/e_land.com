import React from 'react';
import { FacebookIcon, YouTubeIcon } from './icons';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">আমাদের সম্পর্কে</h1>
        <p className="text-gray-600 mb-8 text-center max-w-2xl mx-auto">
          E-Land.com হলো একটি আধুনিক ওয়েব অ্যাপ্লিকেশন যা বাংলাদেশের ভূমি পরিমাপ সংক্রান্ত সকল জটিলতাকে সহজ করার জন্য তৈরি করা হয়েছে। আমাদের লক্ষ্য হলো ডিজিটাল প্রযুক্তির মাধ্যমে জমি পরিমাপের প্রক্রিয়াকে আরও নির্ভুল, স্বচ্ছ এবং সহজলভ্য করে তোলা।
        </p>

        <div className="text-center my-10">
          <p className="text-gray-500 text-sm">Powered by</p>
          <h2 className="text-2xl font-bold text-emerald-600 tracking-wider">Raj Teck Media</h2>
        </div>

        <div className="border-t pt-8">
            <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center">আমাদের সাথে যুক্ত হন</h3>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                <a
                    href="https://www.facebook.com/profile.php?id=100071917954631"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300"
                >
                    <FacebookIcon />
                    <span>ফেসবুকে ফলো করুন</span>
                </a>
                <a
                    href="https://www.youtube.com/@mrreelssub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto flex items-center justify-center gap-3 px-6 py-3 bg-red-600 text-white font-semibold rounded-lg shadow-md hover:bg-red-700 transition-all duration-300"
                >
                    <YouTubeIcon />
                    <span>ইউটিউবে সাবস্ক্রাইব করুন</span>
                </a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
