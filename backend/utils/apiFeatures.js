class Apifeature {


    //importatnt note 
    //we dont write the origianl or operater in the params 
    //we write the operater in the query like this => price[gte]=100
    //this is not safe because user can write any operater in the query like this => price[abc]=100
    //so we have to check the operater in the code and only allow the operaters that we want to allow


    //query => dbquery
    //querystr => req.query
    //allowedFields => fields that we want to allow for filtering, sorting, etc.
    constructor(query, querystr, allowedFields = []) {
        this.query = query;
        this.querystr = querystr;
        this.allowedFields = allowedFields;
    }


    //method for filtering
    //for filter our url is looks like this 
    //http://localhost:5000/api/v1/products?price[gte]=100&price[lte]=1000
    //now the price is look like this in querystr => { price: { gte: 100, lte: 1000 } }
    filter() {

        const queryobj = {};

        for (let key in this.querystr) {

            //before split the key is look like this => price[gte]
            //this split look like this => price[gte] => ['price', 'gte']
            const basefield = key.split('[')[0]; //price[gte] => price

            if (this.allowedFields.includes(basefield)) {

                //if key is in allowedFields
                //now the value of key is look like this => price[gte] => 100
                const operaterMatch = key.match(/\[(gte|gt|lte|lt)\]/); //price[gte] => gte

                //if operaterMatch is not null, then we have to add $ before the operater
                if (operaterMatch) {
                    const operater = `$${operaterMatch[1]}`; //price[gte] => $gte

                    if (!queryobj[basefield]) {
                        queryobj[basefield] = {};
                    }

                    //this queryobj is look like this => { price: { $gte: 100 } }
                    queryobj[basefield][operater] = Number(this.querystr[key]); //price => { $gte: 100 }

                } else {
                    queryobj[basefield] = this.querystr[key]; //price => 100
                }

            } else if (basefield === 'isBlocked') {
                // ✅ THE ONLY FIX — URL params are always strings
                // MongoDB stores isBlocked as Boolean
                // "true" → true  |  "false" → false
                queryobj.isBlocked = this.querystr[key] === 'true';
            }

        }


        //now we have to pass this queryobj to our query
        //this query is look like this => Product.find({ price: { $gte: 100, $lte: 1000 } })
        this.query = this.query.find(queryobj);
        return this;

    }




    //pagination
    //defalutlimiter => 10  => if user does not provide limit in query, it will default to 10
    //page => page number
    paginate(defaultlimiter = 10) {

        const page = parseInt(this.querystr.page) || 1;
        const limiter = parseInt(this.querystr.limit) || defaultlimiter;
        const skip = (page - 1) * limiter;


        //skip => how many documents to skip
        //limit => how many documents to return
        this.query = this.query.skip(skip).limit(limiter);
        return this;

    }


    //sorting
    sort() {
        const allowedfields = ['price', 'category', 'description', 'name', 'createdAt']

        if (this.querystr.sort) {

            //this like look like this => price,category => ['price', 'category']
            const sortfields = this.querystr.sort.split(',')

            //now we have to check if the sortfields are in allowedfields
            const sortby = sortfields.filter((field) => allowedfields.includes(field.replace('-', '')))

            if (sortby.length > 0) {
                //this like look like this => ['price', 'category'] => 'price category'
                const sortedquery = sortby.join(' ');
                this.query = this.query.sort(sortedquery);
            }
        }

        return this

    }



    // Generic text search (case-insensitive)
    // Frontend sends: ?search=keyword
    // Only searches known string fields to avoid searching ObjectIds/numbers.
    search() {
        const raw = this.querystr.search;
        if (!raw) return this;

        const keyword = String(raw).trim();
        if (!keyword) return this;

        const defaultStringFields = ['name', 'title', 'description', 'email'];
        const searchableFields = (Array.isArray(this.allowedFields) && this.allowedFields.length > 0
            ? this.allowedFields
            : defaultStringFields
        ).filter((field) => defaultStringFields.includes(field));

        if (searchableFields.length === 0) return this;

        this.query = this.query.find({
            $or: searchableFields.map((field) => ({
                [field]: { $regex: keyword, $options: 'i' },
            })),
        });

        return this;
    }



}
export { Apifeature }