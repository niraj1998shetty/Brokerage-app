const Customer = require('../models/Customer');

// @route   GET /api/customers
// @desc    Get all customers
// @access  Private
exports.getAllCustomers = async (req, res, next) => {
  try {
    const { status, vendorId, area, type, search } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (vendorId) filter.vendorId = vendorId;
    if (area) filter.area = { $regex: area, $options: 'i' };
    if (type) filter.type = type;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { mobile: { $regex: search, $options: 'i' } },
        { area: { $regex: search, $options: 'i' } },
      ];
    }

    // Vendors can only see their customers
    if (req.user.role === 'Vendor') {
      filter.vendorId = req.user.vendorId;
    }

    const customers = await Customer.find(filter)
      .populate('vendorRef', 'name email mobile')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: customers.length,
      data: customers,
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/customers/:id
// @desc    Get customer by ID
// @access  Private
exports.getCustomerById = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id).populate(
      'vendorRef',
      'name email mobile'
    );

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
    }

    // Check authorization
    if (
      req.user.role === 'Vendor' &&
      customer.vendorId !== req.user.vendorId
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this customer',
      });
    }

    res.json({
      success: true,
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

// @route   POST /api/customers
// @desc    Create new customer
// @access  Private
exports.createCustomer = async (req, res, next) => {
  try {
    const { name, mobile, area, type, description, notes } = req.body;

    // Validate required fields
    if (!name || !mobile || !area || !type) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    const customer = new Customer({
      name,
      mobile,
      area,
      type,
      description,
      notes,
      vendorId: req.user.vendorId || req.user._id.toString(),
      vendorName: req.user.name,
      vendorMobile: req.user.mobile,
      vendorRef: req.user._id,
      status: 'New',
    });

    await customer.save();

    res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

// @route   PUT /api/customers/:id
// @desc    Update customer
// @access  Private
exports.updateCustomer = async (req, res, next) => {
  try {
    const { name, mobile, area, type, description, notes, status } = req.body;

    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
    }

    // Check authorization
    if (
      req.user.role === 'Vendor' &&
      customer.vendorId !== req.user.vendorId
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this customer',
      });
    }

    // Update fields
    if (name) customer.name = name;
    if (mobile) customer.mobile = mobile;
    if (area) customer.area = area;
    if (type) customer.type = type;
    if (description) customer.description = description;
    if (notes) customer.notes = notes;

    // Status update with restrictions
    if (status) {
      if (req.user.role === 'Vendor') {
        // Vendors can only set specific statuses
        const allowedStatuses = ['New', 'In Progress', 'Booked'];
        if (!allowedStatuses.includes(status)) {
          return res.status(403).json({
            success: false,
            message: 'You can only change status to: New, In Progress, or Booked',
          });
        }
      }
      customer.status = status;
    }

    customer.updatedAt = new Date();
    await customer.save();

    res.json({
      success: true,
      message: 'Customer updated successfully',
      data: customer,
    });
  } catch (error) {
    next(error);
  }
};

// @route   DELETE /api/customers/:id
// @desc    Delete customer
// @access  Private/Admin
exports.deleteCustomer = async (req, res, next) => {
  try {
    const customer = await Customer.findById(req.params.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
    }

    // Only admin or the vendor who created it can delete
    if (
      req.user.role !== 'Admin' &&
      customer.vendorId !== req.user.vendorId
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this customer',
      });
    }

    await Customer.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Customer deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/customers/vendor/:vendorId
// @desc    Get customers by vendor ID
// @access  Private
exports.getCustomersByVendor = async (req, res, next) => {
  try {
    const { vendorId } = req.params;

    // Check authorization
    if (
      req.user.role === 'Vendor' &&
      req.user.vendorId !== vendorId
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view these customers',
      });
    }

    const customers = await Customer.find({ vendorId })
      .populate('vendorRef', 'name email mobile')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: customers.length,
      data: customers,
    });
  } catch (error) {
    next(error);
  }
};

// @route   GET /api/customers/statistics/summary
// @desc    Get customer statistics
// @access  Private
exports.getCustomerStats = async (req, res, next) => {
  try {
    const match = {};

    // Vendors see only their stats
    if (req.user.role === 'Vendor') {
      match.vendorId = req.user.vendorId;
    }

    const stats = await Customer.aggregate([
      { $match: match },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const total = await Customer.countDocuments(match);

    res.json({
      success: true,
      data: {
        total,
        byStatus: stats.reduce((acc, stat) => {
          acc[stat._id] = stat.count;
          return acc;
        }, {}),
      },
    });
  } catch (error) {
    next(error);
  }
};
