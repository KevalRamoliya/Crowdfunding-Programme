import React from 'react'

const Card = ({ allcampaign, setOpenModel, setDonate, title }) => {
  console.log(allcampaign, "This is all campaign");

  const defaultCampaigns = [
    {
      title: 'Help Build a School in Rural India',
      description: 'Support the construction of a school to provide quality education to children in underserved areas.',
      target: '10',
      amountCollected: '3.5',
      deadline: '2025-06-30',
    },
    {
      title: 'Clean Water for All',
      description: 'Funding clean water systems in drought-hit villages of Africa.',
      target: '5',
      amountCollected: '2.1',
      deadline: '2025-05-20',
    },
    {
      title: 'Medical Aid for Refugees',
      description: 'Donate to provide critical healthcare services for refugees in crisis zones.',
      target: '8',
      amountCollected: '6.7',
      deadline: '2025-07-15',
    },
  ];

  const campaignsToRender = allcampaign?.length > 0 ? allcampaign : defaultCampaigns;

  const daysLeft = (deadline) => {
    const difference = new Date(deadline).getTime() - Date.now();
    const remainingDays = difference / (1000 * 3600 * 24);
    return remainingDays > 0 ? remainingDays.toFixed(0) : 0;
  }

  return (
    
    // <div class="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl
    // md:px-24 lg:px-8 lg:py-20">
    //   <p class="py-16 text-2xl font-bold leading-5">{title}</p>
    //   <div class="grid gap-5 lg:grid-cols-3 sm:max-w-sm sm:mx-auto lg:max-w-full">
    //     {allcampaign?.map((campaign, i) => (
    //       <div
    //         onClick={() => (setDonate(campaign), setOpenModel(true))}
    //         key={i + 1}
    //         class="cursor-pointer border overflow-hidden transition-shadow
    //         duration-300 bg-white rounded"
    //       >
    //         <img src="https://images.pexels.com/photos/932638/pexels-photo-932638.jpeg?auto=compress&amp;cs=tinysrgb&amp;dpr=3&amp;h=750&amp;w=1260
    //         " class="object-cover w-full rounded h-64" alt=""
    //         />

    //         <div class="py-5 pl-2">

    //           <p class="mb-2 text-xs font-semibold text-green-600 uppercase6">
    //             Days Left: {daysLeft(campaign.deadline)}
    //           </p>

    //           <a
    //             href="/"
    //             aria-label='Article'
    //             class="inline-block mb-3 text-black transition-colors duration-200
    //           hover:text-deep-purple-accent-700"
    //           >
    //             <p class="text-2xl font-bold leading-5">{campaign.title}</p>
    //           </a>

    //           <p class="mb-4 text-gray-700">{campaign.description}</p>

    //           <div class="flex space-x-4">
    //             <p class="font-semibold">
    //               Target: {campaign.target} ETH
    //             </p>
    //             <p class="font-semibold">
    //               Raised: {campaign.amountCollected} ETH
    //             </p>
    //           </div>
    //         </div>
    //       </div>
    //     ))}
    //   </div>
    // </div>
    <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20">
    <p className="py-16 text-2xl font-bold leading-5">{title}</p>
    <div className="grid gap-5 lg:grid-cols-3 sm:max-w-sm sm:mx-auto lg:max-w-full">
      {campaignsToRender.map((campaign, i) => (
        <div
          onClick={() => (setDonate?.(campaign), setOpenModel?.(true))}
          key={i + 1}
          className="cursor-pointer border overflow-hidden transition-shadow duration-300 bg-white rounded"
        >
          <img
            src="https://images.pexels.com/photos/932638/pexels-photo-932638.jpeg?auto=compress&cs=tinysrgb&dpr=3&h=750&w=1260"
            className="object-cover w-full rounded h-64"
            alt=""
          />
          <div className="py-5 pl-2">
            <p className="mb-2 text-xs font-semibold text-green-600 uppercase">
              Days Left: {daysLeft(campaign.deadline)}
            </p>
            <a
              href="#"
              aria-label="Campaign"
              className="inline-block mb-3 text-black transition-colors duration-200 hover:text-deep-purple-accent-700"
            >
              <p className="text-2xl font-bold leading-5">{campaign.title}</p>
            </a>
            <p className="mb-4 text-gray-700">{campaign.description}</p>
            <div className="flex space-x-4">
              <p className="font-semibold">Target: {campaign.target} ETH</p>
              <p className="font-semibold">Raised: {campaign.amountCollected} ETH</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
  );
};

export default Card
